package club.yunzhi.wowserver.repository;

import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.service.WowAuthenticator;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 */
@SpringBootTest()
class AccountRepositoryTest {
    @Autowired
    AccountRepository accountRepository;
    @Test
    void test() {

        Account account = this.accountRepository.findById(1L).get();
        account.setPassword("liuyan");
        this.accountRepository.save(account);
    }
}