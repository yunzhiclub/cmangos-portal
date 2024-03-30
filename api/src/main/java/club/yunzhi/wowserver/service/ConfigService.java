package club.yunzhi.wowserver.service;
import club.yunzhi.wowserver.entity.Config;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import java.util.List;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/6
 */
public interface ConfigService {
    List<Config> findAll();

    Config getByKey(String key, String defaultValue);
    Config getByKey(String key);

    Config initByKey(String key, String value);

    Page<Config> page(Pageable pageable);

}
