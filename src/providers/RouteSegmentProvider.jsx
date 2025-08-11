import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import { Loading } from "../components/Loading";
import ErrorPage from "../components/ErrorPage";
import CreateRole from "../pages/roles/CreateRole";
import RolesList from "../pages/roles/RolesList";
import EditRole from "../pages/roles/EditRole";
import CreateUser from "../pages/users/CreateUser";
import UsersList from "../pages/users/UsersList";
import EditUser from "../pages/users/EditUser";
import CreatePackages from "../pages/management/package/CreatePackages";
import Vehicles from "../pages/management/vehicle/Vehicles";
import AddVehicle from "../pages/management/vehicle/AddVehicle";
import EditVehicle from "../pages/management/vehicle/EditVehicle";
import CustomBooking from "../pages/management/customBooking/CustomBooking";
import ViewTaxes from "../pages/management/taxes/ViewTaxes";
import Fleets from "../pages/inventory/fleet/Fleet";
import Drivers from "../pages/inventory/driver/Drivers";
import Vendors from "../pages/inventory/vendor/Vendors";
import AddFleet from "../pages/inventory/fleet/AddFleet";

const Settings = lazy(() => import("../pages/settings/Settings"));
const Home = lazy(() => import("../pages/home/Home"));
import Leads from "../pages/leads/Leads";
import AddLead from "../pages/leads/AddLead";
import Results from "../pages/leads/Results";
import Management from "../pages/management/Management";
import PendingRequests from "../pages/management/pending-requests/Requests";
import EditPackages from "../pages/management/package/EditPackage";
import ViewPackages from "../pages/management/package/ViewPackages";
import AddDriver from "../pages/inventory/driver/AddDriver";
import AddVendor from "../pages/inventory/vendor/AddVendor";
import EditDriver from "../pages/inventory/driver/EditDriver";
import EditVendor from "../pages/inventory/vendor/EditVendor";
import EditFleet from "../pages/inventory/fleet/EditFleet";
import PendingDriverList from "../pages/management/pending-requests/drivers/PendingList";
import PendingFleetList from "../pages/management/pending-requests/fleets/PendingList";
import PendingVendorList from "../pages/management/pending-requests/vendors/PendingList";
import View from "../pages/inventory/fleet/ViewFleet";
import ViewDriver from "../pages/inventory/driver/ViewDriver";
import ViewVendor from "../pages/inventory/vendor/ViewVendor";

const RouteSegmentProvider = () => {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bookings" element={<Leads />} />
        <Route path="/bookings/lead/search" element={<AddLead />} />
        <Route path="/bookings/lead/results" element={<Results />} />
        <Route path="/management" element={<Management />} />
        <Route
          path="/management/packages/edit/:id"
          element={<EditPackages />}
        />
        <Route path="/management/packages" element={<ViewPackages />} />
        <Route
          path="/management/packages/create"
          element={<CreatePackages />}
        />
        <Route path="/management/vehicles" element={<Vehicles />} />
        <Route path="/management/vehicles/create" element={<AddVehicle />} />
        <Route path="/management/vehicles/edit/:id" element={<EditVehicle />} />
        <Route path="/inventory/fleet" element={<Fleets />} />
        <Route path="/inventory/fleet/add" element={<AddFleet />} />
        <Route path="/inventory/fleet/view/:id" element={<View />} />
        <Route path="/inventory/fleet/edit/:id" element={<EditFleet />} />
        <Route path="/inventory/driver" element={<Drivers />} />
        <Route path="/inventory/driver/add" element={<AddDriver />} />
        <Route path="/inventory/driver/edit/:id" element={<EditDriver />} />
        <Route path="/inventory/driver/view/:id" element={<ViewDriver />} />
        <Route path="/inventory/vendor" element={<Vendors />} />
        <Route path="/inventory/vendor/add" element={<AddVendor />} />
        <Route path="/inventory/vendor/edit/:id" element={<EditVendor />} />
        <Route path="/inventory/vendor/view/:id" element={<ViewVendor />} />
        <Route path="/management/taxes" element={<ViewTaxes />} />
        <Route path="/management/custom-booking" element={<CustomBooking />} />

        <Route
          path="/management/pending-requests"
          element={<PendingRequests />}
        />
        <Route
          path="/management/pending-requests/drivers"
          element={<PendingDriverList />}
        />
        <Route
          path="/management/pending-requests/fleets"
          element={<PendingFleetList />}
        />
        <Route
          path="/management/pending-requests/vendors"
          element={<PendingVendorList />}
        />

        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/user/create" element={<CreateUser />} />
        <Route path="/settings/user/manage" element={<UsersList />} />
        <Route path="/settings/user/manage/:id" element={<EditUser />} />

        <Route path="/settings/roles/create" element={<CreateRole />} />
        <Route path="/settings/roles/manage" element={<RolesList />} />
        <Route path="/settings/roles/manage/:id" element={<EditRole />} />
        <Route path="/*" element={<ErrorPage />} />
      </Routes>
    </Suspense>
  );
};

export default RouteSegmentProvider;
