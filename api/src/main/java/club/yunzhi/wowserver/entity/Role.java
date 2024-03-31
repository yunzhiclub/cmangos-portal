package club.yunzhi.wowserver.entity;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import lombok.Data;
import lombok.EqualsAndHashCode;

@EqualsAndHashCode(callSuper = true)
@Entity
@Data
public class Role extends BaseEntity<Long> {
    public static String KEY_ADMIN = "admin";
    // 标记员
    public static String KEY_USER = "user";


    private String name;
    @Column(name = "k", unique = true, nullable = false)
    private String key;

    private Boolean beSystem = false;   // 是否系统内置

    public Role() {
    }

    public Role(Long id) {
        this.id = id;
    }

}
