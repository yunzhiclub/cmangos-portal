package club.yunzhi.wowserver.repository.specs;

import club.yunzhi.wowserver.entity.Account;
import club.yunzhi.wowserver.entity.Role;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.jpa.domain.Specification;

/**
 * @author kexiaobin
 */
public class AccountSpecs {

    public static Specification<Account> containingName(String name) {
        if (name != null) {
            return (root, criteriaQuery, criteriaBuilder) -> criteriaBuilder.like(root.get("name").as(String.class), String.format("%s%%", name));
        } else {
            return Specification.where(null);
        }
    }

    public static Specification<Account> belongRole(Role role) {
        if (null == role) {
            return Specification.where(null);
        }

        return (root, criteriaQuery, criteriaBuilder) -> criteriaBuilder
            .literal(role.getId()).in(root.join("roles").get("id"));
    }
}
