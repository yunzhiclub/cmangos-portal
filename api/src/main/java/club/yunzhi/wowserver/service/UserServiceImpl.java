package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.User;
import club.yunzhi.wowserver.entity.Role;
import club.yunzhi.wowserver.repository.UserRepository;
import club.yunzhi.wowserver.repository.RoleRepository;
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

    private final RoleRepository roleRepository;

    public UserServiceImpl(UserRepository userRepository, PasswordEncoder passwordEncoder, RoleRepository roleRepository) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.roleRepository = roleRepository;
    }

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<User> accountOptional = this.userRepository.findByUsername(username);
        if (!accountOptional.isPresent()) {
            throw new UsernameNotFoundException("username is not match");
        }

        User user = accountOptional.get();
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
    public User save(AccountDto.SaveRequest saveRequest) {
        User user = new User();
        user.setName(saveRequest.getName());
        user.setUsername(saveRequest.getUsername());
        user.setPassword("yunzhi");
        return this.userRepository.save(user);
    }

    @Override
    public Boolean changeState(AccountDto.ChangeStateRequest changeStateRequest) {
        User user = this.userRepository.findById(changeStateRequest.getAccountId()).orElseThrow(EntityNotFoundException::new);
        user.setState(!user.getState());
        return this.userRepository.save(user).getState();
    }

    @Override
    public boolean checkPasswordIsRight(String oldPassword) {
        return !(this.getCurrentLoginAccount().isPresent() && this.passwordEncoder.matches(oldPassword, this.getCurrentLoginAccount().get().getPassword()));
    }

    @Override
    public void updatePassword(AccountDto.UpdatePasswordRequest updatePasswordRequest) {
        this.getCurrentLoginAccount().ifPresent(account -> {
            if (this.passwordEncoder.matches(updatePasswordRequest.getOldPassword(), account.getPassword())) {
                account.setPassword(updatePasswordRequest.getNewPassword());
                this.userRepository.save(account);
            }
        });
    }

    @Override
    public User getById(Long id) {
        return this.userRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public User update(Long id, AccountDto.UpdateRequest updateRequest) {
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
        return password;
    }

    public Optional<User> getCurrentLoginAccount() {
        return this.userRepository.findById(this.getCurrentLoginAccountId());
    }
}
