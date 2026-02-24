package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.repository.AccountRepository;
import org.springframework.stereotype.Service;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 */
@Service
public class AccountServiceImpl implements AccountService {
    private final AccountRepository accountRepository;

    public AccountServiceImpl(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }
}
