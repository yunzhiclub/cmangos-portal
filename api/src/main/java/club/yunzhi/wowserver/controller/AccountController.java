package club.yunzhi.wowserver.controller;

import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.service.AccountService;
import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/30
 * @blog https://segmentfault.com/u/myskies
 * @description
 */
@RestController
@RequestMapping("account")
public class AccountController {
    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @PostMapping
    @JsonView(SaveView.class)
    Account save(@RequestBody AccountDto.SaveRequest request) {
        return this.accountService.save(request);
    }

    private interface SaveView {
    }
}
