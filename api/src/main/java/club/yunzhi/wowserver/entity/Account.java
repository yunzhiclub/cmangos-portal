package club.yunzhi.wowserver.entity;

import club.yunzhi.wowserver.model.AccountCreator;
import club.yunzhi.wowserver.service.WowAuthenticator;
import com.fasterxml.jackson.annotation.JsonView;
import jakarta.persistence.*;
import lombok.Data;

import java.nio.charset.StandardCharsets;
import java.util.Base64;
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

    @Lob
    @Column(columnDefinition = "LONGTEXT", name = "s")
    @JsonView(SaltView.class)
    private String salt;

    @Lob
    @Column(columnDefinition = "LONGTEXT", name = "v")
    @JsonView(VerifierView.class)
    private String verifier;

    // 4 = Chinese
    private String locale = "";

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
            AccountCreator.AccountData accountData = AccountCreator.createAccountData(username, password);
            this.setVerifier(accountData.v);
            this.setSalt(accountData.s);
        }
    }

    public interface PasswordView {
    }

    public interface SaltView {
    }

    public interface VerifierView {
    }
}
