package club.yunzhi.wowserver.entity;


import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import lombok.Data;

@Entity
@Data
public class Role extends BaseEntity<Long> {
    public static String KEY_ADMIN = "admin";
    // 标记员
    public static String KEY_ANNOTATOR = "annotator";
    // 客户
    public static String KEY_CUSTOMER = "customer";
    // 审核员
    public static String KEY_AUDITOR = "auditor";
    // 数据整理员(图片管理者)
    public static String KEY_DATA_CLEAR = "dataClear";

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
