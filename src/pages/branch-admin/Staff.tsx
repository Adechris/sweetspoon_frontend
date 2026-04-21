import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Users, Plus, Mail, Shield, User, Trash2, Power, Edit3 } from 'lucide-react';
import SearchFilter from '@/components/SearchFilter';
import Pagination from '@/components/Pagination';
import usePagination from '@/hooks/usePagination';
import StaffModal from '@/components/modals/StaffModal';
import { toast } from 'sonner';

const StaffPage = () => {
    const { user: currentUser, staff, addStaff, updateStaff, toggleStaffStatus, hardDeleteStaff } = useApp();
    const [staffSearch, setStaffSearch] = useState('');
    const [staffPage, setStaffPage] = useState(1);
    const [staffModalOpen, setStaffModalOpen] = useState(false);
    const [editingStaff, setEditingStaff] = useState<any>(null);

    const filteredStaff = staff.filter(s =>
        s.name.toLowerCase().includes(staffSearch.toLowerCase()) ||
        s.email.toLowerCase().includes(staffSearch.toLowerCase())
    );
    const staffPag = usePagination(filteredStaff, 6);

    const handleEdit = (member: any) => {
        setEditingStaff(member);
        setStaffModalOpen(true);
    };

    const handleSaveStaff = async (data: any) => {
        try {
            if (editingStaff) {
                await updateStaff(editingStaff.id, data);
            } else {
                await addStaff(data);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (member: any) => {
        if (member.id === currentUser?.id) {
            return toast.error("You cannot delete your own account");
        }
        if (window.confirm(`Are you sure you want to PERMANENTLY delete ${member.name}? This action cannot be undone.`)) {
            await hardDeleteStaff(member.id);
        }
    };

    return (
        <>
            <div className="space-y-6 animate-fade-in">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div>
                        <h1 className="text-2xl font-bold font-display text-foreground">Staff Members</h1>
                        <p className="text-muted-foreground">{filteredStaff.length} team members</p>
                    </div>
                    <button
                        onClick={() => { setEditingStaff(null); setStaffModalOpen(true); }}
                        className="px-4 py-2 rounded-xl gradient-warm text-primary-foreground text-sm font-semibold flex items-center gap-2 hover:opacity-90 transition-opacity"
                    >
                        <Plus className="w-4 h-4" /> Add Staff
                    </button>
                </div>

                <SearchFilter placeholder="Search staff by name or email..." onSearch={v => { setStaffSearch(v); setStaffPage(1); }} />

                <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-border bg-muted/30">
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Team Member</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Role</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Status</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest">Email Address</th>
                                    <th className="px-6 py-4 text-xs font-black text-muted-foreground uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {staffPag.getPageItems(staffPage).map(member => (
                                    <tr key={member.id} className={`hover:bg-muted/30 transition-colors group ${!member.is_active ? 'opacity-60 grayscale-[0.5]' : ''}`}>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-primary-foreground font-black shadow-sm ${member.is_active ? 'gradient-warm' : 'bg-muted-foreground/30'}`}>
                                                    {member.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-foreground group-hover:text-primary transition-colors">{member.name}</div>
                                                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">ID: TB-{String(member.id).padStart(3, '0')}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                                <Shield className="w-3.5 h-3.5" />
                                                {member.role.replace('_', ' ')}
                                            </div>
                                        </td>
                                        <td className="px-6 py-5">
                                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest ${member.is_active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {member.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-5">
                                            <div className="text-sm text-muted-foreground font-medium">{member.email}</div>
                                        </td>
                                        <td className="px-6 py-5 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => handleEdit(member)}
                                                    className="p-2 rounded-lg bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
                                                    title="Edit Member"
                                                >
                                                    <Edit3 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => toggleStaffStatus(member.id, member.role)}
                                                    className={`p-2 rounded-lg transition-colors ${member.is_active ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' : 'bg-green-50 text-green-600 hover:bg-green-100'}`}
                                                    title={member.is_active ? "Deactivate" : "Reactivate"}
                                                >
                                                    <Power className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(member)}
                                                    className="p-2 rounded-lg bg-destructive/5 text-destructive hover:bg-destructive/10 transition-colors"
                                                    title="Permanent Delete"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {filteredStaff.length === 0 && (
                        <div className="py-20 flex flex-col items-center justify-center text-center">
                            <Users className="w-12 h-12 text-muted-foreground/30 mb-4" />
                            <h3 className="text-lg font-bold text-foreground">No personnel records</h3>
                            <p className="text-muted-foreground max-w-xs mt-1">Found no results matching your search criteria.</p>
                        </div>
                    )}
                </div>

                <Pagination
                    currentPage={staffPage}
                    totalPages={staffPag.totalPages}
                    onPageChange={setStaffPage}
                    totalItems={staffPag.totalItems}
                    limit={staffPag.itemsPerPage}
                />
            </div>

            <StaffModal
                isOpen={staffModalOpen}
                onClose={() => { setStaffModalOpen(false); setEditingStaff(null); }}
                onSave={handleSaveStaff}
                initialData={editingStaff}
            />
        </>
    );
};

export default StaffPage;
