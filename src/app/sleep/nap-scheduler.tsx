
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { AlarmClock, ArrowRight, Bed, Sun } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { useLanguage } from "@/context/language-context"

// Age in months to wake window in hours
const wakeWindows: Record<number, { min: number; max: number; napLength: number }> = {
  0: { min: 1, max: 1.5, napLength: 1 }, // 0-1 month
  1: { min: 1, max: 1.5, napLength: 1 },
  2: { min: 1.5, max: 2, napLength: 1.5 },
  3: { min: 1.75, max: 2.5, napLength: 1.5 },
  4: { min: 2, max: 2.75, napLength: 1.5 },
  5: { min: 2.25, max: 3, napLength: 1.5 },
  6: { min: 2.5, max: 3.5, napLength: 1.5 },
  // ... can be extended to older ages
}

const getAgeInMonths = (birthDate: string | Date) => {
  const today = new Date()
  const birth = new Date(birthDate)
  let age = (today.getFullYear() - birth.getFullYear()) * 12
  age -= birth.getMonth()
  age += today.getMonth()
  return age <= 0 ? 0 : age
}

const napSchema = z.object({
  birthDate: z.string().refine((val) => !isNaN(Date.parse(val)), {
    message: "Invalid date format",
  }),
  lastWakeTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:mm format"),
})

type NapFormValues = z.infer<typeof napSchema>

export function NapScheduler() {
  const { t } = useLanguage()
  const [recommendation, setRecommendation] = useState<{
    wakeWindow: string
    napStartTime: string
    napEndTime: string
  } | null>(null)

  const form = useForm<NapFormValues>({
    resolver: zodResolver(napSchema),
    defaultValues: {
      birthDate: "2024-03-15", // Example birth date
      lastWakeTime: "07:00",
    },
  })

  function onSubmit(data: NapFormValues) {
    const ageInMonths = getAgeInMonths(new Date(data.birthDate))
    const ageBracket = Math.min(Math.max(0, Math.floor(ageInMonths)), 6) // Cap at 6 months for this example
    const { min, max, napLength } = wakeWindows[ageBracket]

    const wakeWindowHours = (min + max) / 2
    const lastWake = new Date()
    const [hours, minutes] = data.lastWakeTime.split(":").map(Number)
    lastWake.setHours(hours, minutes, 0, 0)

    const napStartTime = new Date(lastWake.getTime() + wakeWindowHours * 60 * 60 * 1000)
    const napEndTime = new Date(napStartTime.getTime() + napLength * 60 * 60 * 1000)

    const formatTime = (date: Date) => date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })

    setRecommendation({
      wakeWindow: `${min} - ${max} hours`,
      napStartTime: formatTime(napStartTime),
      napEndTime: formatTime(napEndTime),
    })
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle>{t('nap_scheduler_title')}</CardTitle>
          <CardDescription>{t('nap_scheduler_description')}</CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="birthDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('infant_birth_date')}</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastWakeTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('last_wake_time')}</FormLabel>
                    <FormControl>
                      <Input type="time" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit">{t('calculate_nap_schedule')}</Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {recommendation && (
        <Card className="bg-primary/5">
          <CardHeader>
            <CardTitle>{t('nap_recommendation_title')}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Alert>
              <Sun className="h-4 w-4" />
              <AlertTitle>{t('ideal_wake_window')}</AlertTitle>
              <AlertDescription>{recommendation.wakeWindow}</AlertDescription>
            </Alert>
            <Alert>
              <Bed className="h-4 w-4" />
              <AlertTitle>{t('recommended_nap_time')}</AlertTitle>
              <AlertDescription className="flex items-center gap-2 font-medium">
                <span>{recommendation.napStartTime}</span>
                <ArrowRight className="h-4 w-4 text-muted-foreground" />
                <span>{recommendation.napEndTime}</span>
              </AlertDescription>
            </Alert>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button variant="outline" className="w-full">
                <AlarmClock className="mr-2 h-4 w-4" /> {t('set_prep_alarm')}
              </Button>
              <Button className="w-full">
                <AlarmClock className="mr-2 h-4 w-4" /> {t('set_nap_alarm')}
              </Button>
               <Button variant="secondary" className="w-full">
                <AlarmClock className="mr-2 h-4 w-4" /> {t('set_wake_alarm')}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
