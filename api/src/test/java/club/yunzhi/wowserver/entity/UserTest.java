package club.yunzhi.wowserver.entity;

import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import static org.junit.jupiter.api.Assertions.*;

class UserTest {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    @Test
    void password() {
        PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
        String password = passwordEncoder.encode("zyr@841014");
        Assertions.assertTrue(passwordEncoder.matches("zyr@841014", password));
    }

}