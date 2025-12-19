import { createContext, useContext, useState, ReactNode } from 'react';
import { MenuItem } from '../types/menu';
import { menuItemsData } from '../data/menu-items-data';

interface MenuContextType {
  menuItems: MenuItem[];
  addDish: (dish: MenuItem) => void;
  updateDish: (dishId: string, updates: Partial<MenuItem>) => void;
  deleteDish: (dishId: string) => void;
  toggleDishAvailability: (dishId: string) => void;
}

const MenuContext = createContext<MenuContextType | undefined>(undefined);

export function MenuProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(menuItemsData);

  const addDish = (newDish: MenuItem) => {
    setMenuItems([...menuItems, newDish]);
  };

  const updateDish = (dishId: string, updates: Partial<MenuItem>) => {
    setMenuItems(menuItems.map(dish => 
      dish.id === dishId ? { ...dish, ...updates } : dish
    ));
  };

  const deleteDish = (dishId: string) => {
    setMenuItems(menuItems.filter(dish => dish.id !== dishId));
  };

  const toggleDishAvailability = (dishId: string) => {
    setMenuItems(menuItems.map(dish => 
      dish.id === dishId ? { ...dish, available: !dish.available } : dish
    ));
  };

  return (
    <MenuContext.Provider value={{
      menuItems,
      addDish,
      updateDish,
      deleteDish,
      toggleDishAvailability
    }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const context = useContext(MenuContext);
  if (context === undefined) {
    throw new Error('useMenu must be used within a MenuProvider');
  }
  return context;
}