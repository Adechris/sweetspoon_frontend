import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Lock, QrCode, Download, ExternalLink, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const Settings = () => {
    const { user, changePassword } = useApp();
    const [isLoading, setIsLoading] = useState(false);
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });

    const menuUrl = `${window.location.origin}/menu`;

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();

        if (passwords.newPassword !== passwords.confirmPassword) {
            return toast.error("New passwords don't match");
        }

        if (passwords.newPassword.length < 6) {
            return toast.error("New password must be at least 6 characters");
        }

        setIsLoading(true);
        try {
            await changePassword(passwords.currentPassword, passwords.newPassword);
            setPasswords({
                currentPassword: '',
                newPassword: '',
                confirmPassword: ''
            });
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const downloadQRCode = () => {
        const svg = document.querySelector("#menu-qr-code");
        if (!svg) return;
        const svgData = new XMLSerializer().serializeToString(svg);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx?.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL("image/png");
            const downloadLink = document.createElement("a");
            downloadLink.download = "sweetspoon-menu-qr.png";
            downloadLink.href = `${pngFile}`;
            downloadLink.click();
        };
        img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    };

    return (
        <div className="mx-auto space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-3xl font-black tracking-tight">Settings</h1>
                <p className="text-muted-foreground font-medium">Manage your account preferences and security.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-1 space-y-4">
                    <Card className="overflow-hidden border-primary/20 bg-primary/5">
                        <CardHeader className="pb-2">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <QrCode className="w-5 h-5 text-primary" />
                                Global Menu QR
                            </CardTitle>
                            <CardDescription className="text-xs font-medium">
                                Print this code and place it on your flyers, social media, or anywhere customers can scan it.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex flex-col items-center pt-4">
                            <div className="p-4 bg-white rounded-2xl shadow-xl border-4 border-primary/10">
                                <QRCodeSVG
                                    id="menu-qr-code"
                                    value={menuUrl}
                                    size={180}
                                    level="H"
                                    includeMargin={true}
                                />
                            </div>
                            <div className="mt-4 text-center">
                                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Direct Link</p>
                                <a
                                    href={menuUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-primary font-bold text-sm hover:underline flex items-center gap-1 justify-center"
                                >
                                    {menuUrl.replace('http://', '').replace('https://', '')}
                                    <ExternalLink className="w-3 h-3" />
                                </a>
                            </div>
                        </CardContent>
                        <CardFooter className="flex gap-2">
                            <Button
                                variant="outline"
                                className="flex-1 rounded-xl h-9 text-xs font-bold gap-2"
                                onClick={() => window.print()}
                            >
                                <Printer className="w-4 h-4" />
                                Print
                            </Button>
                            <Button
                                className="flex-1 rounded-xl h-9 text-xs font-bold gap-2 gradient-warm"
                                onClick={downloadQRCode}
                            >
                                <Download className="w-4 h-4" />
                                Save
                            </Button>
                        </CardFooter>
                    </Card>
                </div>

                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Lock className="w-5 h-5 text-primary" />
                                Security
                            </CardTitle>
                            <CardDescription className="font-medium text-xs">
                                Update your password to keep your account secure.
                            </CardDescription>
                        </CardHeader>
                        <form onSubmit={handlePasswordChange}>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="current" className="font-bold">Current Password</Label>
                                    <Input
                                        id="current"
                                        type="password"
                                        required
                                        className="rounded-xl"
                                        value={passwords.currentPassword}
                                        onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="new" className="font-bold">New Password</Label>
                                    <Input
                                        id="new"
                                        type="password"
                                        required
                                        className="rounded-xl"
                                        value={passwords.newPassword}
                                        onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="confirm" className="font-bold">Confirm New Password</Label>
                                    <Input
                                        id="confirm"
                                        type="password"
                                        required
                                        className="rounded-xl"
                                        value={passwords.confirmPassword}
                                        onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                    />
                                </div>
                            </CardContent>
                            <CardFooter className="pt-2">
                                <Button
                                    type="submit"
                                    className="rounded-xl gradient-warm font-bold w-full md:w-auto"
                                    disabled={isLoading}
                                >
                                    {isLoading ? 'Updating...' : 'Update Password'}
                                </Button>
                            </CardFooter>
                        </form>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default Settings;
