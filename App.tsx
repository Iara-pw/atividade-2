import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Imagens from "./screens/Imagens";
import Cards from "./screens/Cards";
import Formulario from "./screens/Formulario";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerTitleAlign: "center",
          tabBarActiveTintColor: "#0055A4",
          tabBarInactiveTintColor: "gray",
          tabBarIcon: ({ focused, color, size }) => {
            let iconName: any;

            if (route.name === "Imagens") {
              iconName = focused ? "images" : "images-outline";
            } else if (route.name === "Cards") {
              iconName = focused ? "copy" : "copy-outline";
            } else if (route.name === "Formulário") {
              iconName = focused ? "create" : "create-outline";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
        })}
      >
        <Tab.Screen name="Imagens" component={Imagens} />
        <Tab.Screen name="Cards" component={Cards} />
        <Tab.Screen name="Formulário" component={Formulario} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
