package com.carleasing.inventory.config;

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
                    .year(2024)
                    .price(85000.00)
                    .vin("VIN1234567890")
                    .color("Black")
                    .mileage(0)
                    .hp(350)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .build();

            Car tesla = Car.builder()
                    .brand("Tesla")
                    .model("Model 3")
                    .year(2023)
                    .price(45000.00)
                    .vin("VIN0987654321")
                    .color("White")
                    .mileage(15000)
                    .hp(450)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .build();

            Car audi = Car.builder()
                    .brand("Audi")
                    .model("A4")
                    .year(2022)
                    .price(42000.00)
                    .vin("VIN1122334455")
                    .color("Black")
                    .mileage(20000)
                    .hp(250)
                    .maxCapacity(5)
                    .maxSpeed(240)
                    .build();

            Car bmw = Car.builder()
                    .brand("BMW")
                    .model("3 Series")
                    .year(2023)
                    .price(48000.00)
                    .vin("VIN6677889900")
                    .color("Blue")
                    .mileage(10000)
                    .hp(280)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .build();

            Car mercedes = Car.builder()
                    .brand("Mercedes-Benz")
                    .model("C-Class")
                    .year(2023)
                    .price(50000.00)
                    .vin("VIN1231231231")
                    .color("Silver")
                    .mileage(12000)
                    .hp(270)
                    .maxCapacity(5)
                    .maxSpeed(250)
                    .build();

            Car ford = Car.builder()
                    .brand("Ford")
                    .model("Mustang")
                    .year(2022)
                    .price(55000.00)
                    .vin("VIN4564564564")
                    .color("Red")
                    .mileage(8000)
                    .hp(480)
                    .maxCapacity(4)
                    .maxSpeed(260)
                    .build();

            Car chevrolet = Car.builder()
                    .brand("Chevrolet")
                    .model("Camaro")
                    .year(2023)
                    .price(52000.00)
                    .vin("VIN7897897897")
                    .color("Yellow")
                    .mileage(9000)
                    .hp(455)
                    .maxCapacity(4)
                    .maxSpeed(270)
                    .build();

            Car porsche = Car.builder()
                    .brand("Porsche")
                    .model("911")
                    .year(2023)
                    .price(110000.00)
                    .vin("VIN1010101010")
                    .color("Gray")
                    .mileage(5000)
                    .hp(550)
                    .maxCapacity(4)
                    .maxSpeed(300)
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
