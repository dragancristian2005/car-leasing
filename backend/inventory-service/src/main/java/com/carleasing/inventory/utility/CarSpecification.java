package com.carleasing.inventory.utility;

import com.carleasing.common.model.AcquisitionType;
import com.carleasing.inventory.dto.CarFilter;
import com.carleasing.inventory.model.Car;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;

import java.util.ArrayList;
import java.util.List;

public class CarSpecification {

    public static Specification<Car> filterBy(CarFilter filter) {
        if (filter == null) {
            return null;
        }
        return (root, query, criteriaBuilder) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (filter.make() != null) {
                predicates.add(criteriaBuilder.equal(root.get("brand"), filter.make()));
            }

            if (filter.minPrice() != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("price"), filter.minPrice()));
            }

            if(filter.maxPrice() != null) {
                predicates.add(criteriaBuilder.lessThanOrEqualTo(root.get("price"), filter.maxPrice()));
            }

            if(filter.acquisitionType() == AcquisitionType.PURCHASE ||
               filter.acquisitionType() == AcquisitionType.LEASE) {
                predicates.add(criteriaBuilder.equal(root.get("acquisition_type"), filter.acquisitionType()));
            }

            if(filter.minHp() != null) {
                predicates.add(criteriaBuilder.greaterThanOrEqualTo(root.get("hp"), filter.minHp()));
            }

            return criteriaBuilder.and(predicates.toArray(new Predicate[0]));
        };
    }
}
