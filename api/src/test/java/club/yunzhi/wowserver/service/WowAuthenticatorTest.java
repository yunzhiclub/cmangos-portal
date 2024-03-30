package club.yunzhi.wowserver.service;

import org.junit.jupiter.api.Test;

import java.math.BigInteger;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 * @blog https://segmentfault.com/u/myskies
 * @description
 */
class WowAuthenticatorTest {

    @Test
    void calculateVerifier() {
    }

    @Test
    void generateSalt() {
        byte[] salt = WowAuthenticator.generateSalt();
        byte[] verifiers  = WowAuthenticator.calculateVerifier("panjie", "liuyan", salt);
        return;
    }
}