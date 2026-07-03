function kineticEnergy(mass, velocity) {
    return (1/2)*mass*(velocity*velocity);
}
let mymass = 1000;//kg
let myvelocity = 100;//m/s

let mykineticenergy = kineticEnergy(mymass, myvelocity);
console.log(mykineticenergy, "Joules");
// k.e = 1/2*m*v^2