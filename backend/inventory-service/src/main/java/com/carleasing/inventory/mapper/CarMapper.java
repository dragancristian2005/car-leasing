package com.carleasing.inventory.mapper;

import com.carleasing.inventory.dto.CarView;
import com.carleasing.inventory.dto.CreateCarRequest;
import com.carleasing.inventory.model.Car;
import org.mapstruct.Mapper;
import org.mapstruct.MappingTarget;

@Mapper(componentModel = "spring")
public interface CarMapper {
    Car toEntity(CreateCarRequest carRequest);
    CarView toView(Car car);
    void updateEntityFromRequest(CreateCarRequest request, @MappingTarget Car entity);
}
