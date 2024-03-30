package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.entity.Role;
import club.yunzhi.wowserver.repository.AccountRepository;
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
public class AccountServiceImpl implements AccountService, UserDetailsService {
    private final org.slf4j.Logger logger = LoggerFactory.getLogger(this.getClass());

    private final AccountRepository accountRepository;

    private final PasswordEncoder passwordEncoder;

    private final RoleRepository roleRepository;

    public AccountServiceImpl(AccountRepository accountRepository, PasswordEncoder passwordEncoder, RoleRepository roleRepository) {
        this.accountRepository = accountRepository;
        this.passwordEncoder = passwordEncoder;
        this.roleRepository = roleRepository;
    }

    @Override
    @Transactional
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<Account> accountOptional = this.accountRepository.findByUsername(username);
        if (!accountOptional.isPresent()) {
            throw new UsernameNotFoundException("username is not match");
        }

        Account account = accountOptional.get();
        // 防止后期进行用户权限调用时报no session错误
        account.getAuthorities();
        return account;
    }

    @Override
    public Long getCurrentLoginAccountId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Account account = (Account) authentication.getPrincipal();
        if (null == account) {
            throw new RuntimeException("no account login");
        }
        return account.getId();
    }

    @Override
    public Account findByUsername(String username) {
        return this.accountRepository.findByUsername(username).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public Page<Account> page(String name, Pageable pageable) {
        return this.accountRepository.page(name, pageable);
    }

    @Override
    public Account save(AccountDto.SaveRequest saveRequest) {
        Account account = new Account();
        account.setName(saveRequest.getName());
        account.setUsername(saveRequest.getUsername());
        account.setWechatNum(saveRequest.getWechatNum());
        account.setPassword("yunzhi");
        return this.accountRepository.save(account);
    }

    @Override
    public Boolean changeState(AccountDto.ChangeStateRequest changeStateRequest) {
        Account account = this.accountRepository.findById(changeStateRequest.getAccountId()).orElseThrow(EntityNotFoundException::new);
        account.setState(!account.getState());
        return this.accountRepository.save(account).getState();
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
                this.accountRepository.save(account);
            }
        });
    }

    @Override
    public Account getById(Long id) {
        return this.accountRepository.findById(id).orElseThrow(EntityNotFoundException::new);
    }

    @Override
    public Account update(Long id, AccountDto.UpdateRequest updateRequest) {
        Account account = this.getById(id);
        account.setName(updateRequest.getName());
        List<Role> roles = new ArrayList<>();
        updateRequest.getRoles().forEach(idDto -> {
            roles.add(new Role(idDto.getId()));
        });
        account.setRoles(roles);
        account.setWechatNum(updateRequest.getWechatNum());
        return this.accountRepository.save(account);
    }

    @Override
    public String resetPassword(Long id) {
        String password = RandomStringUtils.randomAlphabetic(6);
        Account account = this.accountRepository.findById(id).orElseThrow(EntityNotFoundException::new);
        account.setPassword(password);
        this.accountRepository.save(account);
        return password;
    }

    public Optional<Account> getCurrentLoginAccount() {
        return this.accountRepository.findById(this.getCurrentLoginAccountId());
    }
}
