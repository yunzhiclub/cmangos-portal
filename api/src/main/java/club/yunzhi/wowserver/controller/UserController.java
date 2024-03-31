package club.yunzhi.wowserver.controller;

import club.yunzhi.wowserver.config.XAuthTokenBeforeFilter;
import club.yunzhi.wowserver.dto.UserDto;
import club.yunzhi.wowserver.entity.User;
import club.yunzhi.wowserver.service.UserService;
import com.fasterxml.jackson.annotation.JsonView;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.SortDefault;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.logout.SecurityContextLogoutHandler;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("user")
public class UserController {
    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @JsonView(LoginJsonVew.class)
    @GetMapping({"login", "currentLoginUser"})
    public User login(Principal account) {
        return this.userService.findByUsername(account.getName());
    }

    @PostMapping("register")
    public void register(@RequestBody @Valid UserDto.RegisterRequest request) {
        this.userService.register(request);
    }

    @PutMapping("resetPassword/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public UserDto.ResetPasswordResponse resetPassword(@PathVariable Long id) {
        return new UserDto.ResetPasswordResponse(this.userService.resetPassword(id));
    }

    @JsonView(PageJsonView.class)
    @GetMapping("page")
    @PreAuthorize("hasRole('ADMIN')")
    public Page<User> page(@SortDefault.SortDefaults(@SortDefault(sort = "id", direction = Sort.Direction.DESC))
                              Pageable pageable, @RequestParam(defaultValue = "") String name) {
        return this.userService.page(name, pageable);
    }

    @JsonView(SaveJsonView.class)
    @PreAuthorize("hasRole('ADMIN')")
    @PostMapping()
    public User save(@RequestBody UserDto.SaveRequest saveRequest) {
        return this.userService.save(saveRequest);
    }

    @PutMapping("changeState")
    @PreAuthorize("hasRole('ADMIN')")
    public Boolean changeState(@RequestBody UserDto.ChangeStateRequest changeStateRequest) {
        return this.userService.changeState(changeStateRequest);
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
        return this.userService.checkPasswordIsRight(oldPassword);
    }

    @PutMapping("updatePassword")
    public void updatePassword(@RequestBody UserDto.UpdatePasswordRequest updatePasswordRequest) {
        this.userService.updatePassword(updatePasswordRequest);
    }

    @GetMapping("{id}")
    @JsonView(GetByIdJsonView.class)
    @PreAuthorize("hasRole('ADMIN')")
    public User getById(@PathVariable Long id) {
        return this.userService.getById(id);
    }

    @PutMapping("{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @JsonView(UpdateJsonView.class)
    public User update(@PathVariable Long id, @RequestBody UserDto.UpdateRequest updateRequest) {
        return this.userService.update(id, updateRequest);
    }

    interface PageJsonView extends User.UsernameView, User.WechatNumView, User.ContainerNameView, User.ContainerStateView, User.RoleView, User.RolesView {
    }

    interface LoginJsonVew extends User.ContainerNameView, User.ContainerPortView, User.ContainerStateView, User.ContainerPasswordView, User.ContainerUsernameView, User.RoleView, User.RolesView, User.UsernameView, User.WechatNumView {
    }

    interface SaveJsonView extends PageJsonView {
    }

    interface GetByIdJsonView extends PageJsonView {
    }

    interface UpdateJsonView extends PageJsonView {
    }
}
