package club.yunzhi.wowserver.startup;

import club.yunzhi.wowserver.service.AccountService;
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

    private final AccountService accountService;

    public static int order = Ordered.HIGHEST_PRECEDENCE;

    public CommandLineRunnerImpl(AccountService accountService) {
        this.accountService = accountService;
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
