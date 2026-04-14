import * as IoIcons from "react-icons/io5";

const IonIcon = ({ name, className }) => {
  // Convert name from kebab-case (e.g. close-outline) to PascalCase with 'Io' prefix (e.g. IoCloseOutline)
  const iconNamePattern = "Io" + name
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join('');

  // Sometime ion-icons use names without 'outline' that map in react-icons. 
  // Let's try to find it
  let IconComponent = IoIcons[iconNamePattern];
  
  if (!IconComponent) {
     // If not found, fallback to outline version if it wasn't specified
     if (!name.includes("outline") && IoIcons[iconNamePattern + "Outline"]) {
        IconComponent = IoIcons[iconNamePattern + "Outline"];
     } else if (name.includes("logo") && IoIcons["IoLogo" + name.split("-")[1].charAt(0).toUpperCase() + name.split("-")[1].slice(1)]) {
        IconComponent = IoIcons["IoLogo" + name.split("-")[1].charAt(0).toUpperCase() + name.split("-")[1].slice(1)];
     }
  }

  // Fallback to a default icon if still not found
  if (!IconComponent) {
     console.warn(`Icon ${name} not found, using default`);
     IconComponent = IoIcons.IoHelpCircleOutline;
  }

  return <IconComponent className={className} />;
};

export default IonIcon;
