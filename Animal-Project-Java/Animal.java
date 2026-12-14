class Animal{

  private String animalSpecies;
  private double weight;
  private double height;

  
  Animal(String animalSpecies, double weight, double height){
    this.animalSpecies  = animalSpecies;
    this.weight         = weight;
    this.height         = height;
  }

  // Getters

  String getAnimalSpecies(){return this.animalSpecies;}
  double getWeight(){return this.weight;}
  double getHeight(){return this.height;}

  // Setters
  
  void setWeight(double weight){
    this.weight = weight;
  }

  // other class functions
  
  
  
}