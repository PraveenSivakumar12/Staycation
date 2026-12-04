import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { API_BASE_URL } from "../../config/api";

const HOTELS_API = `${API_BASE_URL}/api/hotels`;

// 1. Fetch paginated & filtered hotels from backend (uses offset & limit)
export const fetchHotels = createAsyncThunk(
  "hotels/fetchHotels",
  async (params = {}, { getState, rejectWithValue }) => {
    try {
      const state = getState().hotels;
      const activeSearch =
        state.filters.activeMode === "navbar"
          ? state.filters.navSearch
          : state.filters.sidebarSearch;
      const search = params.search ?? activeSearch;
      const minPrice =
        params.minPrice ??
        (state.filters.activeMode === "sidebar" ? state.filters.minPrice : "");
      const maxPrice =
        params.maxPrice ??
        (state.filters.activeMode === "sidebar" ? state.filters.maxPrice : "");
      const page = params.page ?? state.pagination.currentPage;
      const limit = params.limit ?? state.pagination.limit;
      const offset = (page - 1) * limit;

      const query = new URLSearchParams();
      if (search.trim()) query.append("search", search.trim());
      if (minPrice !== "") query.append("minPrice", minPrice);
      if (maxPrice !== "") query.append("maxPrice", maxPrice);
      query.append("offset", String(offset));
      query.append("limit", String(limit));

      const response = await fetch(`${HOTELS_API}?${query.toString()}`);
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Failed to fetch hotels");
      }

      return data;
    } catch (error) {
      return rejectWithValue(
        error.message || "Unable to connect to the backend server"
      );
    }
  }
);

// 2. Fetch a single hotel by ID (for the Detail Page)
export const fetchHotelById = createAsyncThunk(
  "hotels/fetchHotelById",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${HOTELS_API}/${id}`);
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Hotel not found");
      }

      return data.hotel;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to load hotel details");
    }
  }
);

// 3. Create a new hotel (multipart/form-data with image upload)
export const createHotel = createAsyncThunk(
  "hotels/createHotel",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(HOTELS_API, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Failed to add hotel");
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to add hotel");
    }
  }
);

// 4. Update an existing hotel by ID (multipart/form-data, image is optional)
export const updateHotel = createAsyncThunk(
  "hotels/updateHotel",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${HOTELS_API}/${id}`, {
        method: "PUT",
        body: formData,
      });
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Failed to update hotel");
      }

      return data;
    } catch (error) {
      return rejectWithValue(error.message || "Failed to update hotel");
    }
  }
);

// 5. Delete a hotel by ID
export const deleteHotel = createAsyncThunk(
  "hotels/deleteHotel",
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${HOTELS_API}/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data.message || "Failed to delete hotel");
      }

      return { id, message: data.message || "Hotel deleted successfully" };
    } catch (error) {
      return rejectWithValue(error.message || "Failed to delete hotel");
    }
  }
);

const initialState = {
  items: [],
  selectedHotel: null,
  pagination: {
    totalHotels: 0,
    currentPage: 1,
    totalPages: 1,
    limit: 6,
    offset: 0,
  },
  filters: {
    navSearch: "",
    sidebarSearch: "",
    minPrice: "",
    maxPrice: "",
    activeMode: "none", // "none" | "navbar" | "sidebar"
  },
  status: "idle", // "idle" | "loading" | "succeeded" | "failed"
  detailStatus: "idle",
  mutationStatus: "idle",
  error: null,
  successMessage: null,
};

const hotelsSlice = createSlice({
  name: "hotels",
  initialState,
  reducers: {
    setNavbarSearch(state, action) {
      const query = action.payload ?? "";
      state.filters = {
        navSearch: query,
        sidebarSearch: "",
        minPrice: "",
        maxPrice: "",
        activeMode: query.trim() ? "navbar" : "none",
      };
      // Reset to page 1 whenever search changes
      state.pagination.currentPage = 1;
    },
    setSidebarFilters(state, action) {
      const { search = "", minPrice = "", maxPrice = "" } = action.payload || {};
      const hasAny =
        Boolean(search.trim()) || minPrice !== "" || maxPrice !== "";
      state.filters = {
        navSearch: "",
        sidebarSearch: search,
        minPrice,
        maxPrice,
        activeMode: hasAny ? "sidebar" : "none",
      };
      // Reset to page 1 whenever filters change
      state.pagination.currentPage = 1;
    },
    resetFilters(state) {
      state.filters = {
        navSearch: "",
        sidebarSearch: "",
        minPrice: "",
        maxPrice: "",
        activeMode: "none",
      };
      state.pagination.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.pagination.currentPage = action.payload;
    },
    clearSuccessMessage(state) {
      state.successMessage = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Hotels List
      .addCase(fetchHotels.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchHotels.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.hotels || [];
        state.pagination = {
          ...state.pagination,
          ...action.payload.pagination,
        };
      })
      .addCase(fetchHotels.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })

      // Fetch Single Hotel Details
      .addCase(fetchHotelById.pending, (state) => {
        state.detailStatus = "loading";
        state.selectedHotel = null;
        state.error = null;
      })
      .addCase(fetchHotelById.fulfilled, (state, action) => {
        state.detailStatus = "succeeded";
        state.selectedHotel = action.payload;
      })
      .addCase(fetchHotelById.rejected, (state, action) => {
        state.detailStatus = "failed";
        state.error = action.payload;
      })

      // Create Hotel
      .addCase(createHotel.pending, (state) => {
        state.mutationStatus = "loading";
        state.error = null;
      })
      .addCase(createHotel.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.successMessage =
          action.payload.message || "Hotel added successfully!";
      })
      .addCase(createHotel.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })

      // Update Hotel
      .addCase(updateHotel.pending, (state) => {
        state.mutationStatus = "loading";
        state.error = null;
      })
      .addCase(updateHotel.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        const updated = action.payload.hotel;
        state.items = state.items.map((item) =>
          item.id === updated.id ? updated : item
        );
        if (state.selectedHotel?.id === updated.id) {
          state.selectedHotel = updated;
        }
        state.successMessage =
          action.payload.message || "Hotel updated successfully!";
      })
      .addCase(updateHotel.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      })

      // Delete Hotel
      .addCase(deleteHotel.pending, (state) => {
        state.mutationStatus = "loading";
        state.error = null;
      })
      .addCase(deleteHotel.fulfilled, (state, action) => {
        state.mutationStatus = "succeeded";
        state.items = state.items.filter(
          (item) => item.id !== action.payload.id
        );
        state.pagination.totalHotels = Math.max(
          0,
          state.pagination.totalHotels - 1
        );
        state.successMessage = action.payload.message;
      })
      .addCase(deleteHotel.rejected, (state, action) => {
        state.mutationStatus = "failed";
        state.error = action.payload;
      });
  },
});

export const {
  setNavbarSearch,
  setSidebarFilters,
  resetFilters,
  setCurrentPage,
  clearSuccessMessage,
  clearError,
} = hotelsSlice.actions;

export default hotelsSlice.reducer;
