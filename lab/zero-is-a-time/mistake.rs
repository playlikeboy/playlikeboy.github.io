struct Stop {
    scheduled: Option<u32>,
}

fn predict(s: &Stop, delay: u32) -> u32 {
    s.scheduled + delay
}

fn main() {
    println!("{}", predict(&Stop { scheduled: None }, 180));
}
