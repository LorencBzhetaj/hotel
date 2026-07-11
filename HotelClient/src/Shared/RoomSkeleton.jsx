export default function RoomSkeleton() {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
      <div className="h-48 bg-gray-200 animate-pulse" />
      <div className="p-5 space-y-3">
        <div className="flex justify-between items-center">
          <div className="h-3 w-20 bg-gray-200 rounded-full animate-pulse" />
          <div className="h-5 w-16 bg-gray-200 rounded-full animate-pulse" />
        </div>
        <div className="h-3 w-full bg-gray-200 rounded-full animate-pulse" />
        <div className="h-3 w-3/4 bg-gray-200 rounded-full animate-pulse" />
        <div className="h-10 w-full bg-gray-200 rounded-xl animate-pulse mt-2" />
      </div>
    </div>
  );
}
