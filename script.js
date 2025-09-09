const dinoFacts = [
  "Tyrannosaurus rex lived about 68–66 million years ago.",
  "Some dinosaurs, like Velociraptor, had feathers.",
  "Brachiosaurus could grow up to 85 feet long.",
  "Stegosaurus had plates along its back and a small brain.",
  "Triceratops had three facial horns and a large frill.",
  "Ankylosaurus had a heavily armored body and a clubbed tail.",
  "Spinosaurus was possibly semi-aquatic and had a sail on its back.",
  "Pterosaurs were flying reptiles, not true dinosaurs.",
  "The largest known dinosaur might be Argentinosaurus.",
  "Sauropods had long necks for reaching high vegetation.",
  "Some theropods, like Allosaurus, were carnivorous hunters.",
  "Compsognathus was about the size of a chicken.",
  "Parasaurolophus had a long curved crest on its head.",
  "Oviraptor may have cared for its eggs.",
  "Iguanodon had thumb spikes likely used for defense.",
  "Velociraptors were about 6 feet long in real life.",
  "Microraptor could glide between trees using its feathers.",
  "Carnotaurus had small horns above its eyes.",
  "Diplodocus had a whip-like tail.",
  "Maiasaura is known as the 'good mother lizard' for nesting behavior.",
  "Therizinosaurus had enormous clawed hands.",
  "Deinonychus may have hunted in packs.",
  "Allosaurus had a skull adapted to crush bone.",
  "Corythosaurus had a helmet-like crest that could produce sounds.",
  "Pachycephalosaurus had a thick, domed skull used for head-butting.",
  "Baryonyx had a crocodile-like snout for catching fish.",
  "Plateosaurus was an early prosauropod dinosaur.",
  "Tuojiangosaurus had spiked plates along its tail for defense.",
  "Mamenchisaurus had one of the longest necks among dinosaurs.",
  "Ouranosaurus had a sail possibly used for thermoregulation.",
  "Troodon had one of the highest known brain-to-body ratios among dinosaurs.",
  "Saurolophus had a bony crest that may have been inflatable.",
  "Giganotosaurus was one of the largest carnivorous dinosaurs.",
  "Diplodocus vertebrae were hollow, making its neck lighter.",
  "Carnotaurus could run at high speeds for short bursts.",
  "Ankylosaurus' tail club could deliver powerful blows.",
  "Styracosaurus had six long horns extending from its frill.",
  "Fukuiraptor had sharp teeth and a slender body for hunting.",
  "Euoplocephalus had heavy armor and spikes for protection.",
  "Irritator had a long snout and was likely fish-eating.",
  "Suchomimus had long claws for catching fish.",
  "Kentrosaurus had long spikes along its back and tail.",
  "Albertosaurus was a smaller relative of T. rex.",
  "Ceratosaurus had a horn on its nose and blade-like teeth.",
  "Gigantoraptor was an enormous feathered oviraptorosaur.",
  "Mononykus had a single large claw on each hand.",
  "Troodon had keen eyesight and was likely a nocturnal hunter.",
  "Herrerasaurus was one of the earliest known theropods.",
  "Spinosaurs had conical teeth specialized for catching fish.",
  "Amargasaurus had paired spines on its neck for display.",
  "Velociraptor fossils have been found with preserved quill knobs for feathers."
];
const factButton = document.getElementById("factButton");
const factDisplay = document.getElementById("factDisplay");
const colors = ["#0ed693ff", "#ff6600", "#6b5b95", "#ffcc00", "#3498db", "#000000ff", "#ffffff"];

factButton.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * dinoFacts.length);
  factDisplay.style.opacity = 0;
  
  setTimeout(() => {
    factDisplay.textContent = dinoFacts[randomIndex];
    factDisplay.style.color = colors[Math.floor(Math.random() * colors.length)];
    factDisplay.style.opacity = 1;
  }, 50);
});