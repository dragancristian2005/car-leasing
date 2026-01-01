package com.carleasing.inventory.config;

import com.carleasing.common.model.AcquisitionType;
import com.carleasing.common.model.Fuel;
import com.carleasing.common.model.Transmission;
import com.carleasing.inventory.model.Car;
import com.carleasing.inventory.repository.CarRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class InventorySeeder implements CommandLineRunner {

    private final CarRepository carRepository;

    @Override
    public void run(String ...args) throws Exception {
        if(carRepository.count() == 0) {
            Car bmwX5 = Car.builder()
                    .brand("BMW")
                    .model("X5")
                    .type("SUV")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(2350)
                    .fuel(Fuel.PETROL)
                    .year(2024)
                    .price(85000.00)
                    .vin("VIN1234567890")
                    .color("Black")
                    .mileage(0)
                    .hp(350)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .acquisition_type(AcquisitionType.PURCHASE)
                    .build();

            Car tesla = Car.builder()
                    .brand("Tesla")
                    .model("Model 3")
                    .type("Sedan")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(1850)
                    .fuel(Fuel.ELECTRIC)
                    .year(2023)
                    .price(45000.00)
                    .vin("VIN0987654321")
                    .color("White")
                    .mileage(15000)
                    .hp(450)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .acquisition_type(AcquisitionType.PURCHASE)
                    .build();

            Car audi = Car.builder()
                    .brand("Audi")
                    .model("A4")
                    .type("Sedan")
                    .transmission(Transmission.MANUAL)
                    .weight(1525)
                    .fuel(Fuel.DIESEL)
                    .year(2022)
                    .price(42000.00)
                    .vin("VIN1122334455")
                    .color("Black")
                    .mileage(20000)
                    .hp(250)
                    .maxCapacity(5)
                    .maxSpeed(240)
                    .acquisition_type(AcquisitionType.PURCHASE)
                    .build();

            Car bmw = Car.builder()
                    .brand("BMW")
                    .model("3 Series")
                    .type("Sedan")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(1550)
                    .fuel(Fuel.PETROL)
                    .year(2023)
                    .price(48000.00)
                    .vin("VIN6677889900")
                    .color("Blue")
                    .mileage(10000)
                    .hp(280)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .acquisition_type(AcquisitionType.LEASE)
                    .build();

            Car mercedes = Car.builder()
                    .brand("Mercedes-Benz")
                    .model("C-Class")
                    .type("Estate")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(1768)
                    .fuel(Fuel.DIESEL)
                    .year(2023)
                    .price(50000.00)
                    .vin("VIN1231231231")
                    .color("Silver")
                    .mileage(12000)
                    .hp(270)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .acquisition_type(AcquisitionType.LEASE)
                    .build();

            Car ford = Car.builder()
                    .brand("Ford")
                    .model("Mustang")
                    .type("Coupe")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(1660)
                    .fuel(Fuel.PETROL)
                    .year(2022)
                    .price(55000.00)
                    .vin("VIN4564564564")
                    .color("Red")
                    .mileage(8000)
                    .hp(480)
                    .maxCapacity(4)
                    .maxSpeed(260)
                    .acquisition_type(AcquisitionType.PURCHASE)
                    .build();

            Car chevrolet = Car.builder()
                    .brand("Chevrolet")
                    .model("Camaro")
                    .type("Coupe")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(1689)
                    .fuel(Fuel.PETROL)
                    .year(2023)
                    .price(52000.00)
                    .vin("VIN7897897897")
                    .color("Yellow")
                    .mileage(9000)
                    .hp(455)
                    .maxCapacity(4)
                    .maxSpeed(270)
                    .acquisition_type(AcquisitionType.PURCHASE)
                    .build();

            Car porsche = Car.builder()
                    .brand("Porsche")
                    .model("911")
                    .type("Coupe")
                    .transmission(Transmission.AUTOMATIC)
                    .weight(1467)
                    .fuel(Fuel.PETROL)
                    .year(2023)
                    .price(110000.00)
                    .vin("VIN1010101010")
                    .color("Gray")
                    .mileage(5000)
                    .hp(550)
                    .maxCapacity(4)
                    .maxSpeed(300)
                    .acquisition_type(AcquisitionType.PURCHASE)
                    .build();

            carRepository.save(bmw);
            carRepository.save(tesla);
            carRepository.save(audi);
            carRepository.save(bmwX5);
            carRepository.save(mercedes);
            carRepository.save(ford);
            carRepository.save(chevrolet);
            carRepository.save(porsche);

            System.out.println("🚗 Car Inventory seeded successfully!");
        }
    }
}
