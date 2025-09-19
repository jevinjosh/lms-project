import DashboardLayout from "../../components/layout/DashboardLayout";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <h2 className="text-gray-600 text-2xl font-bold mb-6">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <h3 className="text-gray-600 text-lg font-semibold">Card 1</h3>
          <p className="text-gray-600">Some quick info here.</p>
        </Card>

        <Card>
          <h3 className="text-gray-600 text-lg font-semibold">Card 2</h3>
          <p className="text-gray-600">More dashboard content.</p>
        </Card>

        <Card>
          <h3 className="text-gray-600 text-lg font-semibold">Card 3</h3>
          <p className="text-gray-600">Something else important.</p>
        </Card>
      </div>

      <div className="mt-6">
        <Button variant="primary">Add New Item</Button>
      </div>
    </DashboardLayout>
  );
}
