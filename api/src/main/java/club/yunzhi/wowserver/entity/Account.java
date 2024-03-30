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
public class Account extends BaseEntity<Long> implements UserDetails {
    public static Short CONTAINER_STATE_UNBORN = 0;  // 未创建
    public static Short CONTAINER_STATE_STOP = 1;    // 停止
    public static Short CONTAINER_STATE_RUNNING = 2; // 运行中

    @Getter
    @JsonView(ContainerNameView.class)
    String containerName = "";

    @Setter
    @Getter
    Boolean state = true;

    @Getter
    @JsonView(ContainerPortView.class)
    Integer containerPort = null;

    @Setter
    @Getter
    @JsonView(LabelAddressView.class)
    String labelAddress = "";

    @Deprecated
    @Getter
    @JsonView(RoleView.class)
    Integer role = 0;

    @Setter
    @Getter
    @JsonView(WechatNumView.class)
    String wechatNum = "";

    @Setter
    @Getter
    String name = "";

    @JsonView(PasswordView.class)
    private String password;

    @JsonView(UsernameView.class)
    private String username;

    @Setter
    @Getter
    @JsonView(ContainerUsernameView.class)
    String containerUsername;

    @Setter
    @Getter
    @JsonView(ContainerPasswordView.class)
    String containerPassword;

    @Setter
    @Getter
    @JsonView(ContainerStateView.class)
    Short containerState = 0;

    @ManyToMany
    @JsonView(RolesView.class)
    @Getter
    @Setter
    @JoinTable(
        name = "account_roles",
        joinColumns = @JoinColumn(name = "account_id"),
        inverseJoinColumns = @JoinColumn(name = "role_id"))
    List<Role> roles = new ArrayList<>();

    public void setRole(Integer role) {
        this.role = role;
    }

    @Getter
    private static PasswordEncoder passwordEncoder;

    public void setContainerPort(Integer containerPort) {
        this.containerPort = containerPort;
    }

    public void setContainerName(String containerName) {
        this.containerName = containerName;
    }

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
        Account.passwordEncoder = passwordEncoder;
    }

    public void setPassword(String password) {
        if (Account.passwordEncoder == null) {
            throw new RuntimeException("未设置User实体的passwordEncoder，请调用set方法设置");
        }
        this.password = Account.passwordEncoder.encode(password);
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
}
