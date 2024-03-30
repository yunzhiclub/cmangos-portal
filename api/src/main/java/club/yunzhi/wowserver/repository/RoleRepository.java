package club.yunzhi.wowserver.repository;

import club.yunzhi.wowserver.entity.Role;
import org.springframework.data.repository.CrudRepository;

import java.util.Optional;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/24
 */
public interface RoleRepository extends CrudRepository<Role, Long> {
    Optional<Role> findByKey(String key);
}
