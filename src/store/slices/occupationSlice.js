import { createCrudSlice } from "../createCrudSlice";
import {
  getOccupations,
  createOccupation as createOccupationApi,
  updateOccupation as updateOccupationApi,
  deleteOccupation as deleteOccupationApi,
} from "../../api/occupationApi111";

const { reducer, actions } = createCrudSlice({
  name: "OccupationMaster",
  api: {
    getAll: getOccupations,
    create: createOccupationApi,
    update: updateOccupationApi,
    remove: deleteOccupationApi,
  },
});

export const fetchOccupations = actions.fetchAll;
export const createOccupation = actions.createItem;
export const updateOccupation = actions.updateItem;
export const deleteOccupation = actions.deleteItem;
export const { clearError } = actions;

export default reducer;
