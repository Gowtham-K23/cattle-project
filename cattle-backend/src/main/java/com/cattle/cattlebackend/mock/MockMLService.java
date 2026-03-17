package com.cattle.cattlebackend.mock;

import org.springframework.stereotype.Service;
import java.util.*;

@Service
public class MockMLService {

    private static final List<String> CATTLE_BREEDS = List.of(
            "Holstein Friesian", "Jersey", "Gir", "Sahiwal",
            "Red Sindhi", "Tharparkar", "Ongole", "Hallikar"
    );

    private static final List<String> BUFFALO_BREEDS = List.of(
            "Murrah", "Nili-Ravi", "Surti", "Mehsana",
            "Jaffarabadi", "Bhadawari", "Nagpuri", "Pandharpuri"
    );

    private static final List<String> PRECAUTIONS = List.of(
            "Ensure proper vaccination schedule is followed.",
            "Provide clean and adequate drinking water daily.",
            "Check for signs of foot-and-mouth disease.",
            "Maintain proper hygiene in the shelter area.",
            "Consult a veterinarian for a full health checkup.",
            "Ensure balanced nutrition with mineral supplements.",
            "Deworm the animal as per veterinary advice.",
            "Isolate the animal from others until fully recovered."
    );

    private final Random random = new Random();

    public MockMLResult predict(String animalType) {
        List<String> breeds = animalType.equalsIgnoreCase("BUFFALO")
                ? BUFFALO_BREEDS : CATTLE_BREEDS;

        String breed = breeds.get(random.nextInt(breeds.size()));

        // Always above 85% — so every upload is healthy and can be published
        double accuracy = 86.0 + (random.nextDouble() * 13.9);
        accuracy = Math.round(accuracy * 10.0) / 10.0;

        boolean healthy = accuracy >= 85.0; // always true now

        List<String> precautions = new ArrayList<>();
        if (!healthy) {
            List<String> shuffled = new ArrayList<>(PRECAUTIONS);
            Collections.shuffle(shuffled);
            precautions = shuffled.subList(0, 3);
        }

        return new MockMLResult(
                breed,
                animalType.toUpperCase(),
                accuracy,
                healthy,
                precautions
        );
    }

    public static class MockMLResult {
        public String breedType;
        public String animalType;
        public double accuracyScore;
        public boolean healthy;
        public List<String> precautions;

        public MockMLResult(String breedType,
                            String animalType,
                            double accuracyScore,
                            boolean healthy,
                            List<String> precautions) {
            this.breedType     = breedType;
            this.animalType    = animalType;
            this.accuracyScore = accuracyScore;
            this.healthy       = healthy;
            this.precautions   = precautions;
        }
    }
}