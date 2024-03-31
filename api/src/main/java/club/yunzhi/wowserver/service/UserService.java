package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.dto.UserDto;
import club.yunzhi.wowserver.dto.UserDto.RegisterRequest;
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

    User save(UserDto.SaveRequest saveRequest);

    Boolean changeState(UserDto.ChangeStateRequest changeStateRequest);

    boolean checkPasswordIsRight(String oldPassword);

    void updatePassword(UserDto.UpdatePasswordRequest updatePasswordRequest);

    User getById(Long id);

    User update(Long id, UserDto.UpdateRequest updateRequest);

    String resetPassword(Long id);

    void register(RegisterRequest request);
}
