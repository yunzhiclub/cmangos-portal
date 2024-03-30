package club.yunzhi.wowserver.repository;

import club.yunzhi.wowserver.entity.Version;
import org.springframework.data.repository.CrudRepository;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/15
 */
public interface VersionRepository extends CrudRepository<Version, String> {
}
