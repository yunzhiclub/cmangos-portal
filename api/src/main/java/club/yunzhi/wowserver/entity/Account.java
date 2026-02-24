package club.yunzhi.wowserver.entity;

import jakarta.persistence.*;
import lombok.Data;


/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 */
@Entity
@Data
public class Account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String username;
}
