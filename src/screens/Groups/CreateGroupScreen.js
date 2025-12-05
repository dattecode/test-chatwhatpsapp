import { View, Text, ScrollView } from "react-native";
import { useState, useEffect } from "react";
import { GetAll } from "../../api/user";
import { useAuth } from "../../hooks/useAuth";
import { CreateGroup } from "../../components/Group";
import { InputSearch } from "../../hooks/InputSearch";
import { useForm } from "react-hook-form";

export const CreateGroupScreen = () => {
  const { accessToken } = useAuth();

  const { control } = useForm();

  const [users, setUsers] = useState([]);
  const [filtersUsers, setFiltersUsers] = useState([]);
  const [groupIds, setGroupIds] = useState([]);

  const [step, setStep] = useState(1);

  const getUsers = async () => {
    try {
      const response = await GetAll(accessToken);
      setUsers(response);
      setFiltersUsers(response);
    } catch (error) {
      console.log(error);
    }
  };

  const nextStep = () => {
    if (step < 2) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSearch = (searchData) => {
    const filterUsers = users.filter((user) => {
      return user?.email.includes(searchData.toLowerCase());
    });
    setFiltersUsers(filterUsers);
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <ScrollView style={{ backgroundColor: "#fff" }}>
      {step === 1 ? (
        <>
          <InputSearch
            name="search"
            control={control}
            text="Buscar"
            onChange={handleSearch}
          />
          <CreateGroup.ListUser
            users={filtersUsers}
            nextStep={nextStep}
            setGroupIds={setGroupIds}
          />
        </>
      ) : (
        <CreateGroup.FormGroup prevStep={prevStep} usersIDs={groupIds} />
      )}
    </ScrollView>
  );
};
