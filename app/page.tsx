"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { toast } from "sonner"
import { Toaster } from "@/components/ui/sonner"
import { AlertCircle } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { useState } from "react"

export default function Home() {
  const [progress, setProgress] = useState(33)
  const [sliderValue, setSliderValue] = useState([50])

  return (
    <main className="min-h-screen p-8 bg-gradient-to-b from-background to-muted">
      <Toaster />

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center space-y-4 py-8">
          <h1 className="text-4xl font-bold tracking-tight">shadcn/ui 컴포넌트 테스트</h1>
          <p className="text-xl text-muted-foreground">
            모든 기본 컴포넌트가 설치되었습니다. 피그마 디자인을 적용할 준비가 완료되었습니다.
          </p>
        </div>

        {/* Alert Demo */}
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>준비 완료!</AlertTitle>
          <AlertDescription>
            shadcn/ui 설치가 완료되었습니다. 이제 피그마 디자인을 제공해주세요.
          </AlertDescription>
        </Alert>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle>폼 컴포넌트</CardTitle>
              <CardDescription>입력 필드와 선택 요소들</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">이름</Label>
                <Input id="name" placeholder="이름을 입력하세요" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="framework">프레임워크</Label>
                <Select>
                  <SelectTrigger id="framework">
                    <SelectValue placeholder="선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="next">Next.js</SelectItem>
                    <SelectItem value="react">React</SelectItem>
                    <SelectItem value="vue">Vue</SelectItem>
                    <SelectItem value="svelte">Svelte</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="terms" />
                <Label htmlFor="terms">약관에 동의합니다</Label>
              </div>

              <div className="flex items-center space-x-2">
                <Switch id="notifications" />
                <Label htmlFor="notifications">알림 받기</Label>
              </div>

              <RadioGroup defaultValue="option-1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-1" id="option-1" />
                  <Label htmlFor="option-1">옵션 1</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="option-2" id="option-2" />
                  <Label htmlFor="option-2">옵션 2</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* UI Elements Card */}
          <Card>
            <CardHeader>
              <CardTitle>UI 요소들</CardTitle>
              <CardDescription>버튼, 배지, 아바타 등</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Button>기본</Button>
                <Button variant="secondary">보조</Button>
                <Button variant="destructive">삭제</Button>
                <Button variant="outline">윤곽선</Button>
                <Button variant="ghost">고스트</Button>
                <Button variant="link">링크</Button>
              </div>

              <Separator />

              <div className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage src="https://github.com/shadcn.png" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">shadcn</p>
                  <p className="text-xs text-muted-foreground">개발자</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge>기본</Badge>
                <Badge variant="secondary">보조</Badge>
                <Badge variant="destructive">경고</Badge>
                <Badge variant="outline">윤곽선</Badge>
              </div>

              <div className="space-y-2">
                <Label>진행률: {progress}%</Label>
                <Progress value={progress} />
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => setProgress(Math.max(0, progress - 10))}>
                    -10%
                  </Button>
                  <Button size="sm" onClick={() => setProgress(Math.min(100, progress + 10))}>
                    +10%
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label>슬라이더: {sliderValue[0]}</Label>
                <Slider
                  value={sliderValue}
                  onValueChange={setSliderValue}
                  max={100}
                  step={1}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tabs Demo */}
        <Tabs defaultValue="account" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="account">계정</TabsTrigger>
            <TabsTrigger value="password">비밀번호</TabsTrigger>
            <TabsTrigger value="settings">설정</TabsTrigger>
          </TabsList>
          <TabsContent value="account">
            <Card>
              <CardHeader>
                <CardTitle>계정</CardTitle>
                <CardDescription>
                  계정 정보를 관리하세요.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>계정 관련 내용이 여기 표시됩니다.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="password">
            <Card>
              <CardHeader>
                <CardTitle>비밀번호</CardTitle>
                <CardDescription>
                  비밀번호를 변경하세요.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>비밀번호 변경 폼이 여기 표시됩니다.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>설정</CardTitle>
                <CardDescription>
                  앱 설정을 관리하세요.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>설정 옵션들이 여기 표시됩니다.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg">다이얼로그 열기</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>준비 완료!</DialogTitle>
                <DialogDescription>
                  모든 컴포넌트가 정상적으로 작동합니다. 이제 피그마 디자인을 적용할 수 있습니다.
                </DialogDescription>
              </DialogHeader>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline">취소</Button>
                <Button>확인</Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              toast.success("토스트 메시지 테스트", {
                description: "Sonner를 통한 알림이 정상 작동합니다!",
              })
            }}
          >
            토스트 표시
          </Button>
        </div>
      </div>
    </main>
  )
}