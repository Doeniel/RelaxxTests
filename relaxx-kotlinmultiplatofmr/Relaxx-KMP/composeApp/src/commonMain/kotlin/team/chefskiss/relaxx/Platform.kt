package team.chefskiss.relaxx

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform