package club.yunzhi.wowserver.config;

import club.yunzhi.wowserver.entity.User;
import club.yunzhi.wowserver.service.MangosSoapClient;
import club.yunzhi.wowserver.soap.MangosSoapClientBuilder;
import org.springframework.boot.autoconfigure.jackson.Jackson2ObjectMapperBuilderCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.www.BasicAuthenticationFilter;
import org.springframework.util.AntPathMatcher;
import org.springframework.web.servlet.config.annotation.PathMatchConfigurer;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import static org.springframework.security.config.Customizer.withDefaults;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/3
 */
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class WebConfiguration implements WebMvcConfigurer {
    private final XAuthTokenBeforeFilter xAuthTokenBeforeFilter = new XAuthTokenBeforeFilter();
    private final XAuthTokenAfterFilter xAuthTokenAfterFilter = new XAuthTokenAfterFilter();
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) {

        try {
            http
                .csrf(csrf -> csrf.disable())  // 禁止csrf，否则在进行post等请求时，需要在传输数据中加签，后台会进行验签
                .addFilterBefore(xAuthTokenBeforeFilter, BasicAuthenticationFilter.class)
                .addFilterAfter(xAuthTokenAfterFilter, BasicAuthenticationFilter.class)
                .authorizeHttpRequests(authorization ->
                    authorization
                        .requestMatchers("/user/register").permitAll()
                        .anyRequest().authenticated()
                )
                .httpBasic(withDefaults()); // 启用HTTP基本认证
            return http.build();
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Bean
    PasswordEncoder passwordEncoder() {
        PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
        User.setPasswordEncoder(passwordEncoder);
        return passwordEncoder;
    }

    /**
     * 配置JsonView
     */
    @Bean
    public Jackson2ObjectMapperBuilderCustomizer jsonCustomizer() {
        return builder -> {
            builder.defaultViewInclusion(true);
        };
    }

    /**
     * URL忽略大小写
     *
     * @param configurer 配置信息
     */
    @Override
    public void configurePathMatch(final PathMatchConfigurer configurer) {
        final AntPathMatcher pathMatcher = new AntPathMatcher();
        pathMatcher.setCaseSensitive(false);
        configurer.setPathMatcher(pathMatcher);
    }

    @Bean
    public MangosSoapClient mangosSoapClient() {
        return MangosSoapClientBuilder.build("192.168.10.103", 7878);
    }
}
