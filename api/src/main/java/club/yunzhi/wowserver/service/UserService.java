package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/3
 */
public interface UserService {
    Long getCurrentLoginAccountId();

    User findByUsername(String username);

    Page<User> page(String name, Pageable pageable);

    User save(AccountDto.SaveRequest saveRequest);

    Boolean changeState(AccountDto.ChangeStateRequest changeStateRequest);

    boolean checkPasswordIsRight(String oldPassword);

    void updatePassword(AccountDto.UpdatePasswordRequest updatePasswordRequest);

    User getById(Long id);

    User update(Long id, AccountDto.UpdateRequest updateRequest);

    String resetPassword(Long id);
}
