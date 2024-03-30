package club.yunzhi.wowserver.startup;

import club.yunzhi.wowserver.entity.Role;
import club.yunzhi.wowserver.entity.User;
import club.yunzhi.wowserver.repository.RoleRepository;
import club.yunzhi.wowserver.repository.UserRepository;
import club.yunzhi.wowserver.service.UserService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/16
 */
@Component
@Order
public class CommandLineRunnerImpl implements CommandLineRunner, Ordered {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    private final UserService userService;

    private final UserRepository userRepository;

    private final RoleRepository roleRepository;

    public static int order = Ordered.HIGHEST_PRECEDENCE;

    public CommandLineRunnerImpl(UserService userService, UserRepository userRepository, RoleRepository roleRepository) {
        this.userService = userService;
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        String username = "13920618851";
        User admin = this.userRepository.findByUsername(username)
            .orElseGet(() -> {
                User user = new User();
                user.setUsername(username);
                user.setPassword("yunzhi");
                return this.userRepository.save(user);
            });

        Role adminRole = this.roleRepository.findByKey(Role.KEY_ADMIN)
            .orElseGet(() -> {
                Role role = new Role();
                role.setName("管理员");
                role.setBeSystem(true);
                role.setKey(Role.KEY_ADMIN);
                return this.roleRepository.save(role);
            });

        Role userRole = this.roleRepository.findByKey(Role.KEY_USER)
            .orElseGet(() -> {
                Role role = new Role();
                role.setName("用户");
                role.setBeSystem(true);
                role.setKey(Role.KEY_USER);
                return this.roleRepository.save(role);
            });

        if (admin.getRoles().size() == 0) {
            admin.getRoles().add(adminRole);
            admin.getRoles().add(userRole);
            this.userRepository.save(admin);
        }
    }

    @Override
    public int getOrder() {
        return CommandLineRunnerImpl.order;
    }
}
