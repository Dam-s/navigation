// import { StatusBar } from "expo-status-bar";
// import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

// const Accueil = ({ navigation }) => {
//   return (
//     <View style={styles.container}>
//       <View style={{ flex: 1, justifyContent: "center" }}>
//         <Text>Page d'accueil</Text>
//       </View>
//       <View
//         style={{
//           flexDirection: "row",
//           flex: 4,
//           alignItems: "center",
//           justifyContent: "center",
//         }}
//       >
//         <View>
//           <TouchableOpacity
//             style={styles.touche}
//             onPress={() => navigation.navigate("Page1")}
//           >
//             <Text>Page 1</Text>
//           </TouchableOpacity>
//         </View>
//         <View>
//           <TouchableOpacity
//             style={styles.touche}
//             onPress={() => navigation.navigate("Page2")}
//           >
//             <Text>Page 2</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//       <View style={{ flex: 1, alignItems: "center" }}>
//         <Button
//           title="A Propos"
//           onPress={() => navigation.navigate("APropos")}
//         />
//       </View>
//     </View>
//   );
// };
// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//     alignItems: "center",
//     justifyContent: "center",
//   },
//   touche: {
//     margin: 50,
//     justifyContent: "center",
//     backgroundColor: "#0F0",
//     width: 100,
//     alignItems: "center",
//     padding: 20,
//   },
// });

// export default Accueil;


import {  StyleSheet, Text,  View } from "react-native";

const Accueil = () => {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1, justifyContent: "center" }}>
        <Text>Page d'accueil</Text>
        
      </View>
      <View style={{ flex: 1, justifyContent:'flex-end' }}>
        <Text style={{fontSize:128}}>↓</Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  }
});
export default Accueil;
