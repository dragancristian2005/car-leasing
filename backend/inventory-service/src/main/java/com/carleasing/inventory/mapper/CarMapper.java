package com.carleasing.inventory.mapper;

import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.model.Car;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface CarMapper {
    @Mapping(target = "id", ignore = true)
    Car toEntity(CreateCarRequest carRequest);
    CarView toView(Car car);
    @Mapping(target = "id", ignore = true)
    void updateEntityFromRequest(CreateCarRequest request, @MappingTarget Car entity);
}
