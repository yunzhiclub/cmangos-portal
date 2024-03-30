package club.yunzhi.wowserver.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

/**
 * 版本号控制
 *
 * @author panjie 3792535@qq.com
 * @date 2024/3/15
 */
@Entity
public class Version {
    @Id
    String version;
    public Version() {
    }

    public Version(String version) {
        this.version = version;
    }
}
