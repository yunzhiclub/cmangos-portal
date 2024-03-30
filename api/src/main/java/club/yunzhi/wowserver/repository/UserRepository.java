package club.yunzhi.wowserver.repository;

import club.yunzhi.wowserver.entity.User;
import club.yunzhi.wowserver.repository.specs.AccountSpecs;
import org.jetbrains.annotations.NotNull;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.PagingAndSortingRepository;

import java.util.List;
import java.util.Optional;

/**
 * @author panjie 3792535@qq.com
 * @date 2024/3/5
 * todo: 注意启用软删除除，应该提供一个获取所有用户（包括被删除的用户的方法），供StatisticsServiceImpl进行统计使用
 */
public interface UserRepository extends CrudRepository<User, Long>, PagingAndSortingRepository<User, Long>, JpaSpecificationExecutor<User> {
    Optional<User> findByUsername(String username);

    default Page<User> page(String name, @NotNull Pageable pageable) {
        Specification<User> specification = AccountSpecs.containingName(name);
        return this.findAll(specification, pageable);
    }

    List<User> findAllByRole(int i);
}
