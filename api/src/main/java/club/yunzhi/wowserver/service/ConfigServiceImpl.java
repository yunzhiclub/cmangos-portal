package club.yunzhi.wowserver.service;

import club.yunzhi.wowserver.entity.Config;
import club.yunzhi.wowserver.repository.ConfigRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/6
 */
@Service
public class ConfigServiceImpl implements ConfigService {
    private final ConfigRepository configRepository;

    public ConfigServiceImpl(ConfigRepository configRepository) {
        this.configRepository = configRepository;
    }

    @Override
    public Config getByKey(String key, String defaultValue) {
        return this.configRepository.findByKey(key).orElseGet(() -> {
            Config config = new Config();
            config.setKey(key);
            config.setValue(defaultValue);
            return this.configRepository.save(config);
        });
    }

    @Override
    public Config getByKey(String key) {
        return this.getByKey(key, null);
    }

    @Override
    public Config initByKey(String key, String value) {
        return this.getByKey(key, value);
    }

    @Override
    public Page<Config> page(Pageable pageable) {
        return this.configRepository.findAll(pageable);
    }


    @Override
    public List<Config> findAll() {
        return this.configRepository.findAll();
    }
}
