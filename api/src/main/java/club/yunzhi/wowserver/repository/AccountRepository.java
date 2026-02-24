package club.yunzhi.wowserver.repository;

import club.yunzhi.wowserver.entity.Account;
import org.springframework.data.repository.CrudRepository;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 */
public interface AccountRepository extends CrudRepository<Account, Long> {
    Account findByUsername(String upperCase);
}
