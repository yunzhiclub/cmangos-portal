package club.yunzhi.wowserver.controller;

import club.yunzhi.wowserver.config.XAuthTokenBeforeFilter;
import club.yunzhi.wowserver.dto.AccountDto;
import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.service.AccountService;
import com.fasterxml.jackson.annotation.JsonView;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("account")
public class AccountController {
    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @JsonView(LoginJsonVew.class)
    @GetMapping({"login", "currentLoginUser"})
    public Account login(Principal account) {
        return this.accountService.findByUsername(account.getName());
    }

    @PutMapping("resetPassword/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public AccountDto.ResetPasswordResponse resetPassword(@PathVariable Long id) {
        return new AccountDto.ResetPasswordResponse(this.accountService.resetPassword(id));
    }

    @JsonView(PageJsonView.class)
    @GetMapping("page")
    @PreAuthorize("hasRole('ADMIN')")
    public Page<Account> page(@SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                              Pageable pageable, @RequestParam(defaultValue = "") String name) {
        return this.accountService.page(name, pageable);
    }

    @JsonView(SaveJsonView.class)
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping()
    public Account save(@RequestBody AccountDto.SaveRequest saveRequest) {
        return this.accountService.save(saveRequest);
    }

    @PutMapping("changeState")
    @PreAuthorize("hasRole('ADMIN')")
    public Boolean changeState(@RequestBody AccountDto.ChangeStateRequest changeStateRequest) {
        return this.accountService.changeState(changeStateRequest);
    }

    @GetMapping("logout")
    public void logout(HttpServletRequest request, HttpServletResponse response) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();

        if (authentication != null) {
            new SecurityContextLogoutHandler().logout(request, response, authentication);
        }
        String token = request.getHeader("x-auth-token");
        XAuthTokenBeforeFilter.map.remove(token);
    }

    @GetMapping("checkPasswordIsRight")
    public boolean checkPasswordIsRight(@RequestParam String oldPassword) {
        return this.accountService.checkPasswordIsRight(oldPassword);
    }

    @PutMapping("updatePassword")
    public void updatePassword(@RequestBody AccountDto.UpdatePasswordRequest updatePasswordRequest) {
        this.accountService.updatePassword(updatePasswordRequest);
    }

    @GetMapping("{id}")
    @JsonView(GetByIdJsonView.class)
    @PreAuthorize("hasRole('ADMIN')")
    public Account getById(@PathVariable Long id) {
        return this.accountService.getById(id);
    }

    @PutMapping("{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @JsonView(UpdateJsonView.class)
    public Account update(@PathVariable Long id, @RequestBody AccountDto.UpdateRequest updateRequest) {
        return this.accountService.update(id, updateRequest);
    }

    interface PageJsonView extends Account.UsernameView, Account.WechatNumView, Account.ContainerNameView, Account.ContainerStateView, Account.RoleView, Account.RolesView {
    }

    interface LoginJsonVew extends Account.ContainerNameView, Account.ContainerPortView, Account.ContainerStateView, Account.ContainerPasswordView, Account.ContainerUsernameView, Account.RoleView, Account.RolesView, Account.UsernameView, Account.WechatNumView {
    }

    interface SaveJsonView extends PageJsonView {
    }

    interface GetByIdJsonView extends PageJsonView {
    }

    interface UpdateJsonView extends PageJsonView {
    }
}
