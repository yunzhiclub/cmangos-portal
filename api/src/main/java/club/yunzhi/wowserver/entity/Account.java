package club.yunzhi.wowserver.entity;

import club.yunzhi.wowserver.service.WowAuthenticator;
import com.fasterxml.jackson.annotation.JsonView;
import jakarta.persistence.*;
import lombok.Data;

import java.util.HexFormat;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 * https://trinitycore.info/database/335/auth/account
 * https://github.com/TrinityCore/TrinityCore/issues/25157
 */
@Entity
@Data
public class Account {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String username;

    @Transient
    @JsonView(PasswordView.class)
    private String password;

    @Column(columnDefinition = "BINARY(32)")
    @JsonView(SaltView.class)
    private byte[] salt;

    @Column(columnDefinition = "BINARY(32)")
    @JsonView(VerifierView.class)
    private byte[] verifier;

    // 4 = Chinese
    private Byte locale = 4;

    // 关联 ID
    private int recruiter = 0;

    public void setUsername(String username) {
        if (username != null) {
            username = username.toUpperCase();
        }
        this.username = username;
        this.generateVerifier();
    }

    public void setPassword(String password) {
        this.password = password;
        this.generateVerifier();
    }

    public void generateVerifier() {
        if (this.username != null && this.password != null) {
            this.salt = WowAuthenticator.generateSalt();
            this.verifier = WowAuthenticator.calculateVerifier(this.username, this.password, this.salt);
        }
    }

    public String getPassword() {
        return HexFormat.of().formatHex(this.salt) + ":" + HexFormat.of().formatHex(this.salt);
    }

    public interface PasswordView {
    }

    public interface SaltView {
    }

    public interface VerifierView {
    }
}
