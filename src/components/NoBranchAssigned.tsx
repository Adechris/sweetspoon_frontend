import { AlertCircle } from 'lucide-react';

const NoBranchAssigned = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-amber-500" />
            </div>
            <div>
                <h2 className="text-xl font-bold text-foreground">No Branch Assigned</h2>
                <p className="text-sm text-muted-foreground mt-2 max-w-md">
                    You haven't been assigned to a branch yet. Please contact the administrator to get access.
                </p>
            </div>
        </div>
    );
};

export default NoBranchAssigned;
