package club.yunzhi.wowserver.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import lombok.Getter;
import lombok.Setter;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/6
 */
@Entity
@Setter
@Getter
public class Config extends BaseEntity<Long> {
    @Column(name = "k", unique = true)
    String key;

    @Column(name = "v")
    String value = null;

    String description = "";
}
