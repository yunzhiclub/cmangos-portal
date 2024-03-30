package club.yunzhi.wowserver.service;

import jakarta.xml.bind.DatatypeConverter;
import org.junit.jupiter.api.Test;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.math.BigInteger;

import static org.junit.jupiter.api.Assertions.*;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 * @blog https://segmentfault.com/u/myskies
 * @description
 */
class WowAuthenticatorTest {
    private final Logger logger = LoggerFactory.getLogger(this.getClass());

    @Test
    void calculateVerifier() {
    }

    @Test
    void generateSalt() {
        byte[] salt = DatatypeConverter.parseHexBinary("42F291303290972810AE6BDA3AA02CADFD321AA7192277686B9F51D10CBC6D3A");

        byte[] verifiers  = WowAuthenticator.calculateVerifier("test", "test", salt);
        this.logger.info(DatatypeConverter.printHexBinary(verifiers));
    }
}