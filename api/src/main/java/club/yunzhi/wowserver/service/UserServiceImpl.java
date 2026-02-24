package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.UserDto;
import club.yunzhi.wowserver.dto.UserDto.RegisterRequest;
import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.entity.User;
import club.yunzhi.wowserver.entity.Role;
import club.yunzhi.wowserver.repository.AccountRepository;
import club.yunzhi.wowserver.repository.RoleRepository;
import club.yunzhi.wowserver.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import org.apache.commons.lang3.RandomStringUtils;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;


/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/3
 */
@Service
public class UserServiceImpl implements UserService, UserDetailsService {
    private final org.slf4j.Logger logger = LoggerFactory.getLogger(this.getClass());

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final AccountRepository accountRepository;

    private final RoleRepository roleRepository;
    
    private final MangosSoapClient mangosSoapClient;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, AccountRepository accountRepository, RoleRepository roleRepository, MangosSoapClient mangosSoapClient) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.accountRepository = accountRepository;
        this.roleRepository = roleRepository;
        this.mangosSoapClient = mangosSoapClient;
    }

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = this.userRepository.findByUsername(username).orElseThrow(() -> new UsernameNotFoundException("username not found"));

        // 防止后期进行用户权限调用时报no session错误
        user.getAuthorities();
        return user;
    }

    @Override
    public Long getCurrentLoginAccountId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        if (null == user) {
            throw new RuntimeException("no account login");
        }
        return user.getId();
    }

    @Override
    public User findByUsername(String username) {
        return this.userRepository.findByUsername(username).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public Page<User> page(String name, Pageable pageable) {
        return this.userRepository.page(name, pageable);
    }

    @Override
    public User save(UserDto.SaveRequest saveRequest) {
       return this.save(saveRequest.getName(), saveRequest.getUsername(), "yunzhi", null);
    }

    private User save(String name, String username, String password, String email) {
        this.mangosSoapClient.createAccount(username, password);
        Account account = this.accountRepository.findByUsername(username.toUpperCase());
        this.accountRepository.save(account);
        User user = new User();
        user.setAccount(account);
        user.setName(name);
        user.setEmail(email);
        user.setUsername(username);
        user.setPassword(password);
        this.roleRepository.findByKey(Role.KEY_USER).ifPresent(role -> user.getRoles().add(role));
        return this.userRepository.save(user);
    }

    @Override
    public Boolean changeState(UserDto.ChangeStateRequest changeStateRequest) {
        User user = this.userRepository.findById(changeStateRequest.getUserId()).orElseThrow(EntityNotFoundException::new);
        user.setState(!user.getState());
        return this.userRepository.save(user).getState();
    }

    @Override
    public boolean checkPasswordIsRight(String oldPassword) {
        return !(this.getCurrentLoginUser().isPresent() && this.passwordEncoder.matches(oldPassword, this.getCurrentLoginUser().get().getPassword()));
    }

    @Override
    public void updatePassword(UserDto.UpdatePasswordRequest updatePasswordRequest) {
        this.getCurrentLoginUser().ifPresent(user -> {
            if (this.passwordEncoder.matches(updatePasswordRequest.getOldPassword(), user.getPassword())) {
                user.setPassword(updatePasswordRequest.getNewPassword());
                this.userRepository.save(user);
                if (user.getAccount() != null) {
                    this.mangosSoapClient.setPassword(user.getUsername(), updatePasswordRequest.getNewPassword());
                }
            }
        });
    }

    @Override
    public User getById(Long id) {
        return this.userRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public User update(Long id, UserDto.UpdateRequest updateRequest) {
        User user = this.getById(id);
        user.setName(updateRequest.getName());
        List<Role> roles = new ArrayList<>();
        updateRequest.getRoles().forEach(idDto -> {
            roles.add(new Role(idDto.getId()));
        });
        user.setRoles(roles);
        return this.userRepository.save(user);
    }

    @Override
    public String resetPassword(Long id) {
        String password = RandomStringUtils.randomAlphabetic(6);
        User user = this.userRepository.findById(id).orElseThrow(EntityNotFoundException::new);
        user.setPassword(password);
        this.userRepository.save(user);
        if (user.getAccount() != null) {
            this.mangosSoapClient.setPassword(user.getUsername(), password);
            this.accountRepository.save(user.getAccount());
        }
        return password;
    }

    public Optional<User> getCurrentLoginUser() {
        return this.userRepository.findById(this.getCurrentLoginAccountId());
    }

    @Override
    public void register(RegisterRequest request) {
        this.save(request.getName(), request.getUsername(), request.getPassword(), request.getEmail());
    }
}
