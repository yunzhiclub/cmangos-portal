package club.yunzhi.wowserver.entity;

import com.fasterxml.jackson.annotation.JsonView;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/3
 */
@NoArgsConstructor
@Entity
public class User extends BaseEntity<Long> implements UserDetails {
    @Setter
    @Getter
    Boolean state = true;

    @Setter
    @Getter
    String name = "";

    @JsonView(PasswordView.class)
    private String password;

    @JsonView(UsernameView.class)
    @Column(unique = true)
    private String username;
    
    @Setter
    @Getter
    private String email = "";

    @ManyToMany
    @JsonView(RolesView.class)
    @Getter
    @Setter
    @JoinTable(
        name = "user_roles",
        joinColumns = @JoinColumn(name = "user_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id"))
    List<Role> roles = new ArrayList<>();

    @Setter
    @Getter
    @OneToOne
    @JsonView(AccountView.class)
    @JoinColumn(columnDefinition = "INT(11) UNSIGNED")
    Account account = null;

    @Getter
    private static PasswordEncoder passwordEncoder;

    @Override
    @Transient
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return this.getRoles().stream().map(role -> (GrantedAuthority) () -> "ROLE_" + role.getKey().toUpperCase()).toList();
    }

    @Override
    public String getPassword() {
        return password;
    }

    public static void setPasswordEncoder(PasswordEncoder passwordEncoder) {
        User.passwordEncoder = passwordEncoder;
    }

    public void setPassword(String password) {
        if (User.passwordEncoder == null) {
            throw new RuntimeException("未设置User实体的passwordEncoder，请调用set方法设置");
        }
        this.password = User.passwordEncoder.encode(password);
    }

    @Override
    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }

    public interface ContainerUsernameView {
    }

    public interface ContainerNameView {
    }

    public interface ContainerPortView {
    }

    public interface LabelAddressView {
    }

    public interface RoleView {
    }

    public interface WechatNumView {
    }

    public interface ContainerPasswordView {
    }

    public interface PasswordView {
    }

    public interface UsernameView {
    }

    public interface ContainerStateView {
    }

    public interface RolesView {
    }

    public interface AccountView {
    }
}
