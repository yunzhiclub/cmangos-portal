package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.Account;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/3
 */
public interface AccountService {
    Long getCurrentLoginAccountId();

    Account findByUsername(String username);

    Page<Account> page(String name, Pageable pageable);

    Account save(AccountDto.SaveRequest saveRequest);

    Boolean changeState(AccountDto.ChangeStateRequest changeStateRequest);

    boolean checkPasswordIsRight(String oldPassword);

    void updatePassword(AccountDto.UpdatePasswordRequest updatePasswordRequest);

    Account getById(Long id);

    Account update(Long id, AccountDto.UpdateRequest updateRequest);

    String resetPassword(Long id);
}
