package club.yunzhi.wowserver.repository;

import club.yunzhi.wowserver.entity.Config;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.PagingAndSortingRepository;

import java.util.Optional;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/6
 */
public interface ConfigRepository extends CrudRepository<Config, Long>, PagingAndSortingRepository<Config, Long>, JpaRepository<Config, Long> {
    Optional<Config> findByKey(String key);
}
