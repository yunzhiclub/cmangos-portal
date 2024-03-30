package club.yunzhi.wowserver.startup;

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

    public static int order = Ordered.HIGHEST_PRECEDENCE;

    public CommandLineRunnerImpl(UserService userService) {
        this.userService = userService;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {
    }

    @Override
    public int getOrder() {
        return CommandLineRunnerImpl.order;
    }
}
